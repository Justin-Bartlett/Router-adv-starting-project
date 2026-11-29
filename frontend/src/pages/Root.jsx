import { useEffect } from "react"

import { Outlet, useLoaderData, useSubmit } from "react-router-dom"

import MainNavigation from "../components/MainNavigation"
import { getTokenDuration } from "../util/auth"

const RootLayout = () => {
  const token = useLoaderData()
  const submit = useSubmit()

  // auto logout after 1 hour
  useEffect(() => {
    if (!token) {
      return
    }

    if (token === "EXPIRED") {
      submit(null, { action: "/logout", method: "post" })
      return
    }

    const tokenDuration = getTokenDuration()
    console.log(tokenDuration)

    setTimeout(
      () => {
        submit(null, { action: "/logout", method: "post" })
      },
      tokenDuration, // 1 hour (1 * 60 minutes * 60 seconds * 1000 milliseconds)
    )
  }, [token, submit])
  return (
    <>
      <MainNavigation />
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default RootLayout
