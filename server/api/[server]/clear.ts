export default defineEventHandler(async (event) => {
  let { server } = getRouterParams(event)
  const { key } = getQuery(event)

  if (!server) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing server parameter.',
    })
  }

  server = server.toLocaleLowerCase().trim()

  if (!validateServer(server)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid server parameter.',
    })
  }

  const adminKey = useRuntimeConfig().adminKey
  if (!adminKey || key !== String(adminKey)) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden.',
    })
  }

  await deleteApp(server)

  return { status: true }
})
