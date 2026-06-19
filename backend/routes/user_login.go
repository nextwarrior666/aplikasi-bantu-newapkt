package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func UserLoginRoutes(router *gin.Engine) {

	user := router.Group("/user-login")
	{
		user.GET("", controllers.GetUserLogin)
		user.GET("/:id", controllers.GetUserLoginByID)
		user.POST("", controllers.CreateUserLogin)
		user.PUT("/:id", controllers.UpdateUserLogin)
		user.DELETE("/:id", controllers.DeleteUserLogin)

		// RESET PASSWORD ADMIN
		user.PUT("/reset-password/:id", controllers.ResetPasswordUserLogin)
	}
}
