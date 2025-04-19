const getImgUrl = (imgUrl) => {
    return new URL(`../assets/books/${imgUrl}`, import.meta.url).href
}
export default getImgUrl