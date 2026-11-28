import { useEffect } from "react"
import { useFetcher } from "react-router-dom"

import classes from "./NewsletterSignup.module.css"

const NewsletterSignup = () => {
  const fetcher = useFetcher()
  const { data, state } = fetcher

  useEffect(() => {
    if (state === "idle" && data && data.message) {
      window.alert(data.message)
    }
  }, [data, state])
  // fetcher.Form triggers an action but doesn't initialise a route transition
  // stays on same page...
  return (
    <fetcher.Form
      method="post"
      action="/newsletter" // triggers the action of the newsletter route
      className={classes.newsletter}
    >
      <input
        type="email"
        placeholder="Sign up for newsletter..."
        aria-label="Sign up for newsletter"
      />
      <button>Sign up</button>
    </fetcher.Form>
  )
}

export default NewsletterSignup
