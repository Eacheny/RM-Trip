//管理city模块的网络请求
import rmRequest from "../request";

export function getCityAll() {
  return rmRequest.get({
    url: "/city/all",
  });
}