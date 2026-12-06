import React from 'react';
import PropTypes from 'prop-types';
import * as actions from 'src/js/actions/index.js';
import { connect } from 'react-redux';
import { currentFileName } from 'src/js/reducers/index.js';
import textMarkup from 'src/jss/textMarkup.js';
import injectSheet from 'react-jss';
import { reduxForm, Field, startSubmit, formValueSelector } from 'redux-form';
import { formPromiseWrapper } from 'src/js/utils/formUtils.js';
import { TextField } from 'redux-form-material-ui';
import RaisedButton from 'material-ui/RaisedButton';
import { AUTO_FOCUS_TEXT_FIELDS } from 'src/js/constants/general.js';
import Dialog from 'material-ui/Dialog';
import FlatButton from 'material-ui/FlatButton';

// import createDebug from 'debug';
// const debug = createDebug('d3d:popup:save');

const style = {
  ...textMarkup
};

const onSubmit = async (values, dispatch, props) => {
  await formPromiseWrapper(props.save(values.fileName));
  props.onClose();
};


class Save extends React.Component {
  static propTypes = {
    classes: PropTypes.objectOf(PropTypes.string),
    save: PropTypes.func.isRequired,
    submit: PropTypes.func.isRequired,
    handleSubmit: PropTypes.func,
    pristine: PropTypes.bool,
    downloadCurrentSketch: PropTypes.func.isRequired,
    fileName: PropTypes.string.isRequired,
    submitting: PropTypes.bool,
    invalid: PropTypes.bool,
    error: PropTypes.object,
    onClose: PropTypes.func.isRequired
  };
  render() {
    const { classes, handleSubmit, submitting, invalid, error, onClose, submit, save, downloadCurrentSketch, fileName } = this.props;

    return (
      <Dialog
        open
        contentStyle={{ maxWidth: '460px' }}
        actions={[
          <FlatButton label="Отмена" onClick={onClose} />,
          <FlatButton label="Сохранить в файл" onClick={() => downloadCurrentSketch(fileName)} />,
          <RaisedButton label="Сохранить в браузере" onClick={handleSubmit} primary disabled={ submitting || invalid } />
        ]}
        onRequestClose={onClose}
      >
        <div>
          <h2>Сохранить</h2>
          <p>Ваша моделька будет сохранена <u>в хранилище вашего веб-браузера</u>.
          Обязательно сохраняйте копии своих моделек <a> (через меню экспорта)</a>.</p>
          {error && <p className={classes.error}>Ошибка</p>}
          <form onSubmit={handleSubmit}>
            <Field
              autoFocus={AUTO_FOCUS_TEXT_FIELDS}
              name="fileName"
              component={TextField}
              floatingLabelText="Имя файла"
              fullWidth
            />
          </form>
        </div>
      </Dialog>
    );
  }
}

const formName = 'save';

const selector = formValueSelector(formName);

export default connect(state => ({
  fileName: selector(state, "fileName"),
  initialValues: { fileName: currentFileName(state) || '' }
}), (dispatch) => ({
  downloadCurrentSketch: (fileName) => dispatch(actions.files.downloadCurrentSketch(fileName)),
  submit: () => dispatch(startSubmit(formName)),
  save: (fileName) => dispatch(actions.files.saveFile(fileName)),
  onClose: () => dispatch(actions.router.push('/'))
}))(reduxForm({
  form: formName,
  onSubmit
})(injectSheet(style)(Save)));
