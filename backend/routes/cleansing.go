package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func CleansingRoutes(
	r *gin.Engine,
) {
	r.POST(
		"/cleansing",
		controllers.ProcessCleansing,
	)
}
