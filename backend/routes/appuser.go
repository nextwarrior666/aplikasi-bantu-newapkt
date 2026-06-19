package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func AppUserRoutes(router *gin.Engine) {

	app := router.Group("/appuser")

	{
		app.GET("", controllers.GetAppUsers)
		app.GET("/:id", controllers.GetAppUserByID)
		app.POST("", controllers.CreateAppUser)
		app.PUT("/:id", controllers.UpdateAppUser)
		app.DELETE("/:id", controllers.DeleteAppUser)
	}
}
