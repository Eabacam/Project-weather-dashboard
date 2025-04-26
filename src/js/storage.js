const KEY = 'wd:favorites:v1'

export function loadFavorites(){
  try{
    const raw = localStorage.getItem(KEY)
    if(!raw) return []
    return JSON.parse(raw)
  }catch(e){
    console.error('Error reading favorites', e)
    return []
  }
}

export function saveFavorites(list){
  try{
    localStorage.setItem(KEY, JSON.stringify(list))
  }catch(e){
    console.error('Error saving favorites', e)
  }
}

export function addFavorite(cityObj){
  const list = loadFavorites()
  // avoid duplicates by city id if present
  if(list.some(f=>f.id === cityObj.id && f.name === cityObj.name)) return list
  const toSave = { ...cityObj, saved_at: new Date().toISOString() }
  list.unshift(toSave)
  saveFavorites(list)
  return list
}

export function removeFavorite(id){
  const list = loadFavorites().filter(f=>f.id !== id)
  saveFavorites(list)
  return list
}
