package routes

import "github.com/gin-gonic/gin"

func RegisterRoutes(router *gin.Engine) {

	println("REGISTER ROUTES LOADED")

	AuthRoutes(router)
	UserLoginRoutes(router)
	AppUserRoutes(router)

	GangguanRoutes(router)
	CleansingRoutes(router)
	QueryExecutorRoutes(router)
	QueryHistoryRoutes(router)
}
