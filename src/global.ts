import {exec} from './exec/exec'

const {
  console,
  preferences,
  file,
  menu,
} = iina

// const databasePath = preferences.get('database_path')
// console.log('databasePath', databasePath)

setInterval(() => {
  const databasePath = preferences.get('database_paths')
  console.log('database_paths', databasePath)
  // console.log('DATABASEPATH', databasePath)
}, 3000)


const item = menu.item("DUMMY", () => console.log(123), {keyBinding: 'Shift+Meta+C'})
menu.addItem(item);

