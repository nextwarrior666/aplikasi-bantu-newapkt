package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func QueryExecutorRoutes(router *gin.Engine) {

	router.POST(
		"/query-executor",
		controllers.ExecuteQuery,
	)

}
