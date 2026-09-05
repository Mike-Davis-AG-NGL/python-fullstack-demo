// import React from 'react'
import { useNavigate } from "react-router-dom"
import { Box, Button, Grid } from "@mui/material"
import { Form } from "../utils/Form"
import { HomeFilled } from "@mui/icons-material"

export const Signup = () => {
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
                    <Box className='flex items-center justify-center h-full'>
                        <Form />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}
