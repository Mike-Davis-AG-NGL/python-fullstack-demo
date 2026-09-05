// import React from 'react'

import { Box, Button, Grid } from "@mui/material"
import { Form2 } from "../utils/Form2"
import { HomeFilled } from "@mui/icons-material"
import { useNavigate } from "react-router-dom"

export const Login = () => {
    const navigate = useNavigate()
    return (
        <Box className='h-dvh' sx={{ flexGrow: 1 }}>
            <Grid container>
                <Grid size={12}>
                    <Box>
                        <Button variant="text" onClick={() => { navigate('/') }}>
                            <HomeFilled />
                        </Button>
                    </Box>
                </Grid>
                <Grid size={12}>
                    <Box className='flex items-center justify-center'>
                        <Form2 />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}