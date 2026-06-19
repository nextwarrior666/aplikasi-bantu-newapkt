package config

import (
	"fmt"
	"os"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DBBantu *gorm.DB
var DBAPKT *gorm.DB

func ConnectDB() {

	connectBantu()
	connectAPKT()
}

func connectBantu() {

	dsn := fmt.Sprintf(
		"host=%s user=%s password=%s dbname=%s port=%s sslmode=disable",
		os.Getenv("DB_BANTU_HOST"),
		os.Getenv("DB_BANTU_USER"),
		os.Getenv("DB_BANTU_PASSWORD"),
		os.Getenv("DB_BANTU_NAME"),
		os.Getenv("DB_BANTU_PORT"),
	)

	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})

	if err != nil {
		panic(err)
	}

	DBBantu = db
}

func connectAPKT() {

	dsn := fmt.Sprintf(
		"host=%s user=%s password=%s dbname=%s port=%s sslmode=disable",
		os.Getenv("DB_APKT_HOST"),
		os.Getenv("DB_APKT_USER"),
		os.Getenv("DB_APKT_PASSWORD"),
		os.Getenv("DB_APKT_NAME"),
		os.Getenv("DB_APKT_PORT"),
	)

	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})

	if err != nil {
		panic(err)
	}

	DBAPKT = db
}
