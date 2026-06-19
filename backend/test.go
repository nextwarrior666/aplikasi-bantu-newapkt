package main

import (
	"fmt"

	"golang.org/x/crypto/bcrypt"
)

func main() {

	hash := "$2a$12$p9YvnLLsiShsjxxuJpwpJ.WR77ItWO1hoawiUSaRMFlQT6yk1OJFW"

	err := bcrypt.CompareHashAndPassword(
		[]byte(hash),
		[]byte("123456"),
	)

	if err == nil {
		fmt.Println("MATCH")
	} else {
		fmt.Println("TIDAK MATCH")
	}
}
