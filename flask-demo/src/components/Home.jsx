// import React from 'react'
import { Box, Grid } from '@mui/material'
import { SplitButton } from '../utils/SplitButton'
// import { useEffect, useState } from 'react'

export const Home = () => {

    return (
        <Box sx={{ flexGrow: 1 }}>
            <Grid container>
                <Grid size={12}>
                    <Box className="flex items-center justify-center h-dvh">
                        <SplitButton/>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}