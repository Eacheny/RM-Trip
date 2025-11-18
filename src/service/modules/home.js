import rmRequest from "@/service/request"

export function getHomeHotSuggests() {
  return rmRequest.get({
    url: "/home/hotSuggests",
  })
}

export function getHomeCategories() {
  return rmRequest.get({
    url: "/home/categories",
  })
}


export function getHomeHouselist(currentPage) {
  return rmRequest.get({
    url: "/home/houselist",
    params: {
      page: currentPage
    }
  })
}