import * as yup from 'yup'

const nameRegex = /^[A-Za-zА-Яа-яІіЇїЄє'-]{3,}$/
const passwordRules = /^(\S*)(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/

export const signupSchema = yup.object({
  firstName: yup
    .string()
    .trim()
    .matches(nameRegex, 'Only letters, min 3 characters')
    .required('Required'),

  lastName: yup
    .string()
    .trim()
    .matches(nameRegex, 'Only letters, min 3 characters')
    .required('Required'),

  displayName: yup
    .string()
    .trim()
    .matches(nameRegex, 'Only letters, min 3 characters')
    .required('Required'),

  email: yup.string().email('Invalid email').required('Required'),

  password: yup
    .string()
    .matches(passwordRules, 'Min 5 chars, 1 uppercase, 1 lowercase, 1 number')
    .required('Required'),

  passwordConfirmation: yup
    .string()
    .oneOf([yup.ref('password')], 'Password must match')
    .required('Required'),

  role: yup.string().required('Please select role'),

  acceptedAllow: yup.boolean(),
})
