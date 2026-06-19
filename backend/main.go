package main

import (
	"backend/config"
	"backend/routes"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {

	godotenv.Load()

	config.ConnectDB()

	router := gin.Default()

	// 🔥 FIX PENTING: HILANGKAN 307 REDIRECT ISSUE
	router.RedirectTrailingSlash = false
	router.RedirectFixedPath = false

	// CORS
	router.Use(cors.New(config.CorsConfig()))

	// ROUTES
	routes.RegisterRoutes(router)

	router.Run(":8083")
}
