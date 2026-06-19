package models

import "time"

type Gangguan struct {
	NoLaporan   string     `gorm:"column:no_laporan"`
	NamaPelapor string     `gorm:"column:nama_pelapor"`
	StatusAkhir string     `gorm:"column:status_akhir"`
	Rating      *float64   `gorm:"column:rating"`
	UpdatedDate *time.Time `gorm:"column:updated_date"`
}
