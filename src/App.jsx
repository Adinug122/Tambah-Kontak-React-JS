import { useState,useEffect} from "react";

function App(){

  const [nama,setNama] = useState("")
  const [alamat,setAlamat] = useState("")
  
  const [data,ListData] = useState(()=>{
    const simpan = localStorage.getItem("list_data");
    return simpan ? JSON.parse(simpan) : []
  })

  const [cari,setCari] = useState("")

  const [isEdit,setEdit] = useState(false)
  const [idEdit,setId] = useState(null)
 
  useEffect(()=>{
    localStorage.setItem("list_data",JSON.stringify(data))
  },[data])

  function tambah(){
    if( nama === "" || alamat === "") return

    const dataku = {
      id:Date.now(),
      nama:nama,
      alamat:alamat,
    }

    ListData([...data,dataku])
    setNama("")
    setAlamat("")
  }

  function edit(item){
    setEdit(true)
    setNama(item.nama)
    setAlamat(item.alamat)
    setId(item.id)
  }

  function mulaiEdit(){
  const dataUpdate = data.map((item)=>
  item.id === idEdit ? {...item, nama: nama , alamat:alamat} : item )
  ListData(dataUpdate)
  setEdit(false)
  setId(null)
  setNama("")
  setAlamat("")
  }

  function hapus(id){
    const dataHapus = data.filter((item)=> item.id !== id)
    ListData(dataHapus)
  }

  function reset(){
    ListData([])
  }

return (
  
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 py-12"> 
    <div className="max-w-md w-full">
         <label htmlFor="nama" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Cari data
            </label>
            <input
          
              required
              value={cari}
              onChange={(e)=>setCari(e.target.value)}
              className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-lime-500 dark:focus:ring-lime-400 focus:border-lime-500 dark:focus:border-lime-400 outline-none transition-colors text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              placeholder="Adi Nugroho"
            />
      <div className="bg-white dark:bg-gray-800 rounded-2xl mt-5 shadow-lg p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-lime-100 dark:bg-lime-900/40 rounded-xl mb-4">
            <svg className="w-6 h-6 text-lime-600 dark:text-lime-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Aplikasi Daftar Kontak</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Hai From JOKO UI</p>
        </div>

        <div className="space-y-6">
          <div>
            <label htmlFor="nama" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Nama
            </label>
            <input
              id="nama"
              name="nama"
              type="nama"
              autoComplete="nama"
              required
              value={nama}
              onChange={(e)=>setNama(e.target.value)}
              className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-lime-500 dark:focus:ring-lime-400 focus:border-lime-500 dark:focus:border-lime-400 outline-none transition-colors text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              placeholder="Adi Nugroho"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
               Alamat
              </label>
              
            </div>
            <input
              id="text"
              name="text"
              type="text"
              required
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-lime-500 dark:focus:ring-lime-400 focus:border-lime-500 dark:focus:border-lime-400 outline-none transition-colors text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              placeholder="Madiun"
            />
          </div>

          <button
            
            onClick={isEdit ? mulaiEdit : tambah}
            className="w-full bg-lime-600 dark:bg-lime-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-lime-700 dark:hover:bg-lime-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lime-500 dark:focus:ring-offset-gray-800 transition-colors"
          >
            {isEdit ? "Simpan Peubahan" : "Tambah"}
          </button>

          <button
        
             onClick={reset}
            className="w-full bg-yellow-600 dark:bg-yellow-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-lime-700 dark:hover:bg-lime-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lime-500 dark:focus:ring-offset-gray-800 transition-colors"
          >
            Reset
          </button>
        </div>
 <div className="mt-8 space-y-4">
  {data.filter((item) => item.nama.toLowerCase().includes(cari.toLowerCase()))
    .map((item) => (
      <div key={item.id} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600 flex justify-between items-center group transition-all">
        <div className="text-gray-900 dark:text-white">
          <p className="font-bold text-lg uppercase tracking-tight">{item.nama}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">📍 {item.alamat}</p>
        </div>
        <div className="flex gap-1">     
        <button
          onClick={() => hapus(item.id)}
          className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-2 px-4 rounded-lg hover:bg-red-600 hover:text-white transition-all text-xs font-bold"
        >
          HAPUS
        </button>
        <button
          onClick={()=> edit(item)}
          className="bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-red-400 p-2 px-4 rounded-lg hover:bg-yellow-600 hover:text-white transition-all text-xs font-bold"
        >
          Edit
        </button>
         </div>
      </div>
  ))}
</div>
  
      </div>
    </div>
  </div>
);

}

export default App