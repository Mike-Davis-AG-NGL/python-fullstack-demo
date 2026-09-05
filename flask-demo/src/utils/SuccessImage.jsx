// import React from 'react'

import { Box, Card, CardActionArea, CardContent, CardMedia, Grid, Typography } from "@mui/material"
import success from '../assets/Check Mark.gif'

export const SuccessImage = ({name}) => {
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
                                    image={success}
                                    alt="Success"
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div">
                                        Welcome!
                                    </Typography>
                                    <Typography gutterBottom variant="h2" component="div">
                                        {name}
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
