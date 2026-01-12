import { signupSchema } from '../validation/signupSchema'
import styles from './AuthForm.module.scss'
import classNames from 'classnames'
import { ErrorMessage, Field, Form, Formik } from 'formik'

function SignupForm() {
  return (
    <Formik
      initialValues={{
        firstName: '',
        lastName: '',
        displayName: '',
        email: '',
        password: '',
        passwordConfirmation: '',
        role: '',
        acceptedAllow: false,
      }}
      validationSchema={signupSchema}
      onSubmit={(values) => {
        console.log('SIGNUP DATA', values)
      }}
    >
      {({ errors, touched, handleBlur }) => (
        <Form className={styles.form}>
          <h2 className={styles.title}>CREATE AN ACCOUNT</h2>
          <div className={styles.post}>
            We always keep your name and email address private.
          </div>
          <div className={styles.formInner}>
            <div className={styles.field}>
              <Field
                name="firstName"
                onBlur={handleBlur}
                className={classNames(
                  styles.input,
                  touched.firstName && errors.firstName && styles.error
                )}
                placeholder="First name"
              />
              <ErrorMessage
                name="firstName"
                component="div"
                className={styles.errorMessage}
              />
            </div>
            <div className={styles.field}>
              <Field
                name="lastName"
                onBlur={handleBlur}
                className={classNames(
                  styles.input,
                  touched.lastName && errors.lastName && styles.error
                )}
                placeholder="Last name"
              />
              <ErrorMessage
                name="lastName"
                component="div"
                className={styles.errorMessage}
              />
            </div>
          </div>

          <div className={styles.formInner}>
            <div className={styles.field}>
              <Field
                name="displayName"
                onBlur={handleBlur}
                className={classNames(
                  styles.input,
                  touched.displayName && errors.displayName && styles.error
                )}
                placeholder="Display name"
              />
              <ErrorMessage
                name="displayName"
                component="div"
                className={styles.errorMessage}
              />
            </div>
            <div className={styles.field}>
              <Field
                name="email"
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
            </div>{' '}
          </div>
          <div className={styles.formInner}>
            <div className={styles.field}>
              <Field
                name="password"
                onBlur={handleBlur}
                type="password"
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

            <div className={styles.field}>
              <Field
                name="passwordConfirmation"
                onBlur={handleBlur}
                type="password"
                className={classNames(
                  styles.input,
                  touched.passwordConfirmation &&
                    errors.passwordConfirmation &&
                    styles.error
                )}
                placeholder="Confirmation password"
              />
              <ErrorMessage
                name="passwordConfirmation"
                component="div"
                className={styles.errorMessage}
              />
            </div>
          </div>

          <div className={styles.field}>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <Field
                  type="radio"
                  name="role"
                  value="bayer"
                  onBlur={handleBlur}
                />
                <div className={styles.ratioSpan}>
                  <span className={styles.ratioSpanTitle}>Join As a Bayer</span>
                  <span>
                    I am looking for a Name, Logo or Tagline for your business,
                    brand or product.
                  </span>
                </div>
              </label>
              <label className={styles.radioLabel}>
                <Field
                  type="radio"
                  name="role"
                  value="creative"
                  onBlur={handleBlur}
                />
                <div className={styles.ratioSpan}>
                  <span className={styles.ratioSpanTitle}>
                    Join As a Creative{' '}
                  </span>
                  <span>
                    I plan to submite name ideas, Logo designs or sell names in
                    Domain Marketplace.
                  </span>
                </div>
              </label>
              <ErrorMessage
                name="role"
                component="div"
                className={styles.errorMessage}
              />
            </div>
          </div>

          <div className={styles.field}>
            <div className={styles.checkboxField}>
              <label className={styles.checkboxLabel}>
                <Field type="checkbox" name="acceptedAllow" />
                <span>
                  By clicking this checkbox, you agree to you Terms of Service
                </span>
              </label>
              <ErrorMessage
                name="acceptedAllow"
                component="div"
                className={styles.errorMessage}
              />
            </div>
          </div>
          <button type="submit" className={styles.button}>
            Create Account
          </button>
        </Form>
      )}
    </Formik>
  )
}

export default SignupForm
