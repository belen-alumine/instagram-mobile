import * as yup from 'yup'; 

//******* AUTH SCHEMAS *******//
export const loginSchema = yup.object().shape({
    email: yup.string().required('Email is required').email('Insert valid email'),
    password: yup.string().required('Password is required'),
});


export const registerSchema = yup.object().shape({
    name: yup.string().required('Name is required').matches(/^[a-zA-ZÀ-ÿ\s]+$/, 'Invalid data. Name only can contain letters'),
    email: yup.string().required('Email is required').email('Insert valid email'),
    password: yup.string().required('Password is required'),
    image: yup.string().url('Insert valid URL').required('Image is required'),
});

//******* POST SCHEMAS *******//

export const postSchema = yup.object().shape({
    image: yup.string().url().required(),
    description: yup.string().required(),
});

export const postCommentSchema = yup.object().shape({
    body: yup.string().min(1,"Comment can not be empty")
                      .max(2200,"Comment must be less than 2200 characters"),
});

//******* SEARCH SCHEMAS *******//

export const searchSchema = yup.object({
    query: yup.string().required('Search text is required'),
});