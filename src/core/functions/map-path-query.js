function map_query( query = {}) {
    let url = ''
    if (Object.keys(query).length > 0) {
        for (const [key, value] of Object.entries(query)) { url += (`${key}=${value}&`) }
        url = url.slice(0,-1)
    }
    return `?${url}`
}

export {
    map_query
}