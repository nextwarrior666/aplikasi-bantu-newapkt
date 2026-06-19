package controllers

import (
	"backend/config"

	"github.com/gin-gonic/gin"
)

func GetQueryHistory(c *gin.Context) {

	startDate :=
		c.Query("start_date")

	endDate :=
		c.Query("end_date")

	username :=
		c.Query("username")

	db :=
		config.DBBantu.
			Table("query_execution_log")

	if startDate != "" &&
		endDate != "" {

		db = db.Where(
			"DATE(created_at) BETWEEN ? AND ?",
			startDate,
			endDate,
		)
	}

	if username != "" {

		db = db.Where(
			"LOWER(username) LIKE LOWER(?)",
			"%"+username+"%",
		)
	}

	var logs []map[string]interface{}

	err := db.
		Order("id DESC").
		Limit(100).
		Find(&logs).Error

	if err != nil {

		c.JSON(500, gin.H{
			"success": false,
			"message": err.Error(),
		})

		return
	}

	c.JSON(200, gin.H{
		"success": true,
		"data":    logs,
	})
}
