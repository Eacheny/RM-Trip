import rmRqueset from '../request'

export function getDetailInfos(houseId) {
  return rmRqueset.get(
    {
      url: '/detail/infos',
      params: {
        houseId
      }
    }
  )
}