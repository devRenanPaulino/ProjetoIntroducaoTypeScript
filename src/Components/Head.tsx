import React from 'react'

type props = {
  title: string
  description: string
}

const Head = ({title, description} : props) => {
  React.useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description])
  return (
    null
  )
}

export default Head