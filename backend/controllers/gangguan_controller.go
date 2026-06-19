package controllers

import (
	"backend/config"
	"backend/models"
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetGangguanByNoLaporan(c *gin.Context) {

	no := c.Param("no")

	var data models.Gangguan

	err := config.DBAPKT.
		Table("gangguan").
		Select("no_laporan, nama_pelapor, status_akhir, rating, updated_date").
		Where("no_laporan = ?", no).
		First(&data).Error

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"message": "Data tidak ditemukan",
		})
		return
	}

	c.JSON(http.StatusOK, data)
}
