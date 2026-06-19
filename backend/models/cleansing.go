package models

import "time"

type CleansingBackup struct {
	ID              int       `gorm:"column:id"`
	NoLaporan       string    `gorm:"column:no_laporan"`
	NamaPelapor     string    `gorm:"column:nama_pelapor"`
	StatusAkhir     string    `gorm:"column:status_akhir"`
	Rating          *float64  `gorm:"column:rating"`
	StatusCleansing string    `gorm:"column:status_cleansing"`
	ProcessedAt     time.Time `gorm:"column:processed_at"`
	NoTiket         string    `json:"no_tiket"`
}
