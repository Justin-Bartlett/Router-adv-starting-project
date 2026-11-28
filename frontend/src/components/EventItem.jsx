import { Link, useRouteLoaderData, useSubmit } from "react-router-dom"

import classes from "./EventItem.module.css"

function EventItem({ event }) {
  const token = useRouteLoaderData()
  const submit = useSubmit()

  const startDeleteHandler = () => {
    const proceed = window.confirm("Are you sure?")

    if (proceed) {
      submit(null, { method: "delete" })
    }
  }

  return (
    <article className={classes.event}>
      <img src={event.image} alt={event.title} />
      <h1>{event.title}</h1>
      <time>{event.date}</time>
      <p>{event.description}</p>
      {token && (
        <menu className={classes.actions}>
          <Link to="edit" title="edit">
            Edit
          </Link>
          <button onClick={startDeleteHandler} title="delete">
            Delete
          </button>
        </menu>
      )}
    </article>
  )
}

export default EventItem
