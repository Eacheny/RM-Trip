import rmRequest from "@/service/request"

export function getHomeHotSuggests() {
  return rmRequest.get({
    url: "/home/hotSuggests",
  })
}