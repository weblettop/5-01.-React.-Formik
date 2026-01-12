import { loginSchema } from '../validation/loginSchema'
import styles from './AuthForm.module.scss'
import classNames from 'classnames'
import { Form, ErrorMessage, Field, Formik } from 'formik'

function LoginForm() {
  return (
    <Formik
      initialValues={{
        email: '',
        password: '',
      }}
      validationSchema={loginSchema}
      onSubmit={(values) => {
        console.log('LOGIN DATA', values)
      }}
    >
      {({ errors, touched, handleBlur }) => (
        <Form className={styles.form}>
          <h2 className={styles.title}>LOGIN TO YOUR ACCOUNT</h2>

          <div className={styles.field}>
            <Field
              name="email"
              type="email"
              onBlur={handleBlur}
              className={classNames(
                styles.input,
                touched.email && errors.email && styles.error
              )}
              placeholder="Email"
            />

            <ErrorMessage
              name="email"
              component="div"
              className={styles.errorMessage}
            />
          </div>

          <div className={styles.field}>
            <Field
              name="password"
              type="password"
              onBlur={handleBlur}
              className={classNames(
                styles.input,
                touched.password && errors.password && styles.error
              )}
              placeholder="Password"
            />

            <ErrorMessage
              name="password"
              component="div"
              className={styles.errorMessage}
            />
          </div>

          <button type="submit" className={styles.button}>
            LOGIN
          </button>
        </Form>
      )}
    </Formik>
  )
}

export default LoginForm
