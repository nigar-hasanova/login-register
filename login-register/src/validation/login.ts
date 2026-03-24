import * as Yup from 'yup';

const loginSchema = Yup.object({
    email: Yup.string().email('Email duzgun deyil').required('Email bos ola bilmez'),
    password: Yup.string().min(6, 'Minimum 6 simvol').required('Password bos ola bilmez'),
});


const registerSchema = Yup.object({
    firstName: Yup.string()
        .min(2, 'Ad duzgun deyil')
        .required('Ad bos ola bilmez'),

    lastName: Yup.string()
        .min(2, 'Soyad duzgun deyil')
        .required('Soyad bos ola bilmez'),

    email: Yup.string()
        .email('Email duzgun deyil')
        .required('Email bos ola bilmez'),

    phone: Yup.string()
        .matches(
            /^\+?[0-9]{1,4}?[-.\s]?(\([0-9]{1,5}\)|[0-9]{1,5})[-.\s]?[0-9]{3,4}[-.\s]?[0-9]{3,4}$/,
            'Telefon duzgun formatda deyil'
        )
        .required('Telefon bos ola bilmez'),

    password: Yup.string()
        .min(6, 'Minimum 6 simvol')
        .required('Password bos ola bilmez'),

    confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Sifre uygun olmalidir')
        .required('Confirm password bos ola bilmez'),
});

export { loginSchema, registerSchema };