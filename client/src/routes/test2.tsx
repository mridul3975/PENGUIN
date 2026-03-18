import { useMe } from '@/hooks/api/use-auth'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react';

export const Route = createFileRoute('/test2')({
  component: RouteComponent,
})

function RouteComponent() {
  const me = useMe();

  useEffect(
    () => {
      me.execute();
    },
    [me]
  )

  return (
    <>
      <h1>user data:</h1>
      <pre>{JSON.stringify(me.data, null, 2)}</pre>
    </>
  )
}
