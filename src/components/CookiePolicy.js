import Snackbar from '@mui/material/Snackbar'

export default function CookiePolicy({ open, setOpen }) {

  const handleAgree = () => {
    setOpen(false)
    localStorage.setItem("sutd-rootsite-cookie-policy", true)
  }

  return (
    <Snackbar
      open={open}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      className='bg-white fixed z-50 p-4 px-6 rounded shadow-xl max-w-xs'
    >
      <div className='flex flex-col'>
        <div className='flex flex-row'>
          <span className='self-center font-semibold text-xl'>Cookie Policy</span>
        </div>
        <div className='flex flex-row pt-2'>
          <span>This website uses <a href='https://www.cookiesandyou.com/' target={'_blank'} rel="noreferrer" className='text-red-600'>cookies</a> to give you a better experience.</span>
        </div>
        <div className='flex flex-row justify-end'>
          <button
            className='text-white px-4 py-2 bg-root-red hover:bg-red-700 font-bold rounded text-sm focus:outline-none'
            onClick={handleAgree}>
            Agree
          </button>
        </div>
      </div>
    </Snackbar>
  )
}