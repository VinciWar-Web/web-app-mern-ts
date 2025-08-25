import { Box } from '@mui/material'
import logoLogin from '../../common/assets/logo.webp'

const LogoLogin = () => {
  return (
    <Box>
      <img src={logoLogin} alt='logo' style={{ height: '70vh' }} />
    </Box>
  )
}

export default LogoLogin
