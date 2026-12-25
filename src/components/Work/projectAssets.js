const assets = import.meta.glob('/src/assets/*', {
    eager: true,
    import: 'default',
    query: '?url',
})

export const getProjectImage = imageName => imageName ? assets[`/src/assets/${imageName}`] : undefined
