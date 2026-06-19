package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func QueryHistoryRoutes(
	router *gin.Engine,
) {

	router.GET(
		"/query-history",
		controllers.GetQueryHistory,
	)
}
