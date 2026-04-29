import { useFormik } from "formik";
import { useEffect, useState } from "react";
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useBlogAddMutation } from "../store/api";
import type  { Blog } from "../types/blogType";

export default function BlogAdd() {

    const [add, { isLoading }] = useBlogAddMutation()

    const [value, setValue] = useState('');

    const formik = useFormik<Blog>({
        initialValues: {
            title: '',
            desc: '',
            image: '',
            category: ''
        },
        onSubmit: async (values) => {
            const result = await add(values)
            if (result) {
                formik.resetForm();
                setValue('')
            }
        }
    })

    useEffect(() => {
        formik.setFieldValue('desc', value)
    }, [value])
    return (
        <div className="container">
            <h1>Add</h1>
            <form onSubmit={formik.handleSubmit}>
                <input
                    type="text"
                    name="title"
                    value={formik.values.title}
                    onChange={formik.handleChange}
                />

                <input
                    type="text"
                    name="image"
                    value={formik.values.image}
                    onChange={formik.handleChange}
                />

                <input
                    type="text"
                    name="category"
                    value={formik.values.category}
                    onChange={formik.handleChange}
                />

                <ReactQuill theme="snow" value={value} onChange={setValue} />

                <button type="submit">
                    {isLoading ? 'loading' : 'add'}
                </button>
            </form>
        </div>
    )
}
