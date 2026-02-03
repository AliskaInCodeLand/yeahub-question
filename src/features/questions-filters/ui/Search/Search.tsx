import { useAppDispatch } from "@/app/store";
import { useDebounce } from "@/shared/lib/hooks/useDebounce";
import { InputStroke } from "@/shared/ui/input/ui/InputStroke";
import { useEffect, useState } from "react"
import { setFilters } from "../../model/filterSlice";

export const Search = () => {
    const [value, setValue] = useState('');
    const debounced = useDebounce(value, 1000);
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(setFilters({title: debounced}))
    }, [debounced]);

    return <InputStroke text={value} setText={setValue}/>;
}