import { Box  ,Typography , useTheme} from '@mui/material'
import { tokens } from '../../theme'
import { useTranslation } from 'react-i18next';

export default function StaticBox({title , subtitle , icon , increase}) {

    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const { t } = useTranslation(); 
    
    
  return (
    <Box width="100%" m='0 0px'>
        <Box display='flex' justifyContent='space-between'>
         <Typography variant='h3' fontWeight='bold' sx={{color:colors.danger}}>
                    {title}
                </Typography>
                {icon}


            </Box>
        </Box>

  )
}
