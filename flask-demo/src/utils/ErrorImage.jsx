// import React from 'react'
import { Box, Grid, Card, CardActionArea, CardMedia, CardContent, Typography } from "@mui/material"
import error from '../assets/Error 404.gif'

export const ErrorImage = () => {
    return (
        <Box sx={{ flexGrow: 1 }}>
            <Grid container>
                <Grid size={12}>
                    <Box className="flex items-center justify-center h-dvh">
                        <Card sx={{ maxWidth: 545 }}>
                            <CardActionArea>
                                <CardMedia
                                    component="img"
                                    height="100"
                                    image={error}
                                    alt="user not found"
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight:'bold' }}>
                                        User not found
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}
