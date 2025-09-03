import React from "react";
import {useAlert} from "@/providers/AlertProvider";
import {Button} from "@mui/material";

export const HomeComponent = () => {
    const {setOpen, setTitle, setDescription, setConfirmHandler} = useAlert();

    return <Button onClick={() => {
        setOpen(true);
        setTitle("Title Hai Ye");
        setDescription("Description Hai Ye");
        setConfirmHandler(() => {
            return () => {
                console.log("confirm handler clicked")
            }
        })
    }
    }>Click For Alert </Button>

}