import * as Yup from 'yup';

const loginSchema = Yup.object({
    email: Yup.string().email('Email duzgun deyil').required('Email bos ola bilmez'),
    password: Yup.string().min(6, 'Minimum 6 simvol').required('Password bos ola bilmez'),
});

export default loginSchema;