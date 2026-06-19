package controllers

import (
	"backend/config"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type QueryRequest struct {
	Database string `json:"database"`
	Query    string `json:"query"`
	UserID   int64  `json:"userid"`
	Username string `json:"username"`
}

func ExecuteQuery(c *gin.Context) {

	var req QueryRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(400, gin.H{
			"success": false,
			"message": "Request tidak valid",
		})
		return
	}

	start := time.Now()

	queryUpper :=
		strings.ToUpper(
			strings.TrimSpace(req.Query),
		)

	//----------------------------------------------------
	// BLOCK KEYWORD BERBAHAYA
	//----------------------------------------------------

	forbidden := []string{
		"DROP ",
		"TRUNCATE ",
		"ALTER ",
		"CREATE ",
		"GRANT ",
		"REVOKE ",
	}

	for _, keyword := range forbidden {

		if strings.Contains(
			queryUpper,
			keyword,
		) {

			c.JSON(400, gin.H{
				"success": false,
				"message": "Keyword " + strings.TrimSpace(keyword) + " tidak diizinkan",
			})

			return
		}
	}

	//----------------------------------------------------
	// DETEKSI QUERY TYPE
	//----------------------------------------------------

	queryType := ""

	switch {

	case strings.HasPrefix(queryUpper, "SELECT"):
		queryType = "SELECT"

	case strings.HasPrefix(queryUpper, "INSERT"):
		queryType = "INSERT"

	case strings.HasPrefix(queryUpper, "UPDATE"):
		queryType = "UPDATE"

	case strings.HasPrefix(queryUpper, "DELETE"):
		queryType = "DELETE"

	default:

		c.JSON(400, gin.H{
			"success": false,
			"message": "Query tidak diizinkan",
		})

		return
	}

	//----------------------------------------------------
	// VALIDASI UPDATE / DELETE
	//----------------------------------------------------

	if queryType == "UPDATE" ||
		queryType == "DELETE" {

		// wajib ada WHERE

		if !strings.Contains(
			queryUpper,
			"WHERE",
		) {

			c.JSON(400, gin.H{
				"success": false,
				"message": queryType + " wajib menggunakan WHERE",
			})

			return
		}

		// blok WHERE 1=1

		if strings.Contains(
			queryUpper,
			"WHERE 1=1",
		) {

			c.JSON(400, gin.H{
				"success": false,
				"message": "WHERE 1=1 tidak diizinkan",
			})

			return
		}
	}

	//----------------------------------------------------
	// PILIH DATABASE
	//----------------------------------------------------

	var db *gorm.DB

	if req.Database == "DBBANTU" {
		db = config.DBBantu
	} else {
		db = config.DBAPKT
	}

	//----------------------------------------------------
	// SELECT
	//----------------------------------------------------

	if queryType == "SELECT" {

		rows, err := db.Raw(req.Query).Rows()

		if err != nil {

			saveQueryLog(
				req,
				queryType,
				0,
				time.Since(start).Milliseconds(),
				err.Error(),
				"FAILED",
			)

			c.JSON(500, gin.H{
				"success": false,
				"message": err.Error(),
			})

			return
		}

		defer rows.Close()

		columns, err := rows.Columns()

		if err != nil {

			c.JSON(500, gin.H{
				"success": false,
				"message": err.Error(),
			})

			return
		}

		results := []map[string]interface{}{}

		var count int64 = 0

		for rows.Next() {

			values :=
				make([]interface{}, len(columns))

			valuePtrs :=
				make([]interface{}, len(columns))

			for i := range columns {
				valuePtrs[i] = &values[i]
			}

			if err := rows.Scan(valuePtrs...); err != nil {
				continue
			}

			row := map[string]interface{}{}

			for i, col := range columns {

				val := values[i]

				if b, ok := val.([]byte); ok {
					row[col] = string(b)
				} else {
					row[col] = val
				}
			}

			results =
				append(results, row)

			count++
		}

		saveQueryLog(
			req,
			queryType,
			count,
			time.Since(start).Milliseconds(),
			"",
			"SUCCESS",
		)

		c.JSON(200, gin.H{
			"success":    true,
			"query_type": queryType,
			"columns":    columns,
			"rows":       results,
			"total":      count,
		})

		return
	}

	//----------------------------------------------------
	// INSERT UPDATE DELETE
	//----------------------------------------------------

	result := db.Exec(req.Query)

	if result.Error != nil {

		saveQueryLog(
			req,
			queryType,
			0,
			time.Since(start).Milliseconds(),
			result.Error.Error(),
			"FAILED",
		)

		c.JSON(500, gin.H{
			"success": false,
			"message": result.Error.Error(),
		})

		return
	}

	saveQueryLog(
		req,
		queryType,
		result.RowsAffected,
		time.Since(start).Milliseconds(),
		"",
		"SUCCESS",
	)

	c.JSON(200, gin.H{
		"success":       true,
		"query_type":    queryType,
		"affected_rows": result.RowsAffected,
		"message":       queryType + " berhasil dijalankan",
	})
}

func saveQueryLog(
	req QueryRequest,
	queryType string,
	affectedRows int64,
	executionTime int64,
	errorMessage string,
	status string,
) {

	err := config.DBBantu.
		Table("query_execution_log").
		Create(map[string]interface{}{
			"userid":            req.UserID,
			"username":          req.Username,
			"database_name":     req.Database,
			"query_text":        req.Query,
			"query_type":        queryType,
			"affected_rows":     affectedRows,
			"execution_time_ms": executionTime,
			"status":            status,
			"error_message":     errorMessage,
		}).Error

	if err != nil {
		println("Gagal simpan query log:", err.Error())
	}
}
