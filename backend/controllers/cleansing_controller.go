package controllers

import (
	"backend/config"
	"fmt"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type CleansingRequest struct {
	NoLaporan string `json:"no_laporan"`
	UserID    int64  `json:"userid"`
	NoTiket   string `json:"no_tiket"`
}

func ProcessCleansing(c *gin.Context) {

	var req CleansingRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(400, gin.H{
			"message": "Request tidak valid",
		})
		return
	}

	//--------------------------------------------------
	// AMBIL DATA GANGGUAN DARI APKT
	//--------------------------------------------------

	var gangguan struct {
		NoLaporan   string
		NamaPelapor string
		StatusAkhir string
		Rating      *float64
	}

	err := config.DBAPKT.
		Table("gangguan").
		Select(`
			no_laporan,
			nama_pelapor,
			status_akhir,
			rating
		`).
		Where("no_laporan = ?", req.NoLaporan).
		First(&gangguan).Error

	if err != nil {
		c.JSON(404, gin.H{
			"message": "Data gangguan tidak ditemukan",
		})
		return
	}

	//--------------------------------------------------
	// VALIDASI NO TIKET
	//--------------------------------------------------

	if req.NoTiket == "" {
		c.JSON(400, gin.H{
			"message": "No tiket wajib diisi",
		})
		return
	}

	//--------------------------------------------------
	// SIMPAN HISTORY (cleansing_rating_backup)
	//--------------------------------------------------

	err = config.DBBantu.
		Table("cleansing_rating_backup").
		Create(map[string]interface{}{
			"no_laporan":       gangguan.NoLaporan,
			"nama_pelapor":     gangguan.NamaPelapor,
			"status_akhir":     gangguan.StatusAkhir,
			"rating_sebelum":   gangguan.Rating,
			"rating_sesudah":   nil,
			"userid":           req.UserID,
			"no_tiket":         req.NoTiket,
			"status_cleansing": "CLEANSING_PROCESS",
		}).Error

	if err != nil {
		// c.JSON(500, gin.H{
		// 	"message": "Gagal simpan history",
		// })
		fmt.Println("ERROR DBBANTU:", err)

		c.JSON(500, gin.H{
			"message": err.Error(),
		})
		return
	}

	//--------------------------------------------------
	// STEP 1 - UPDATE RATING = NULL
	//--------------------------------------------------

	err = config.DBAPKT.
		Table("gangguan").
		Where("no_laporan = ?", req.NoLaporan).
		Update("rating", nil).Error

	if err != nil {
		c.JSON(500, gin.H{
			"message": "Gagal update rating",
		})
		return
	}

	//--------------------------------------------------
	// STEP 2 - UPDATE UPDATED_DATE
	//--------------------------------------------------

	err = config.DBAPKT.
		Table("gangguan").
		Where("no_laporan = ?", req.NoLaporan).
		Update("updated_date", gorm.Expr("clock_timestamp()")).Error

	if err != nil {
		c.JSON(500, gin.H{
			"message": "Gagal update updated_date",
		})
		return
	}

	//--------------------------------------------------
	// RESPONSE
	//--------------------------------------------------

	c.JSON(200, gin.H{
		"message": "Cleansing berhasil",
	})
}
