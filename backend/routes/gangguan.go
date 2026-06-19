package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func GangguanRoutes(r *gin.Engine) {
	r.GET("/gangguan/:no", controllers.GetGangguanByNoLaporan)
}
