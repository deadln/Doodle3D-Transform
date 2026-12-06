import React from 'react';
import PropTypes from 'prop-types';
import * as actions from 'src/js/actions/index.js';
import { connect } from 'react-redux';
import { Link } from 'react-router';
import { VERSION } from '@doodle3d/doodle3d-core/lib/constants/general.js';
import injectSheet from 'react-jss';
import textMarkup from 'src/jss/textMarkup.js';
import SignUpPay from 'src/js/components/SignUpPay.js';
import Dialog from 'material-ui/Dialog';
import iconDoodle3D from 'img/apple-touch-icon-144x144-precomposed.png';
import imgScreenshot from 'img/screenshot.png';

// import createDebug from 'debug';
// const debug = createDebug('d3d:popup:about');

const styles = {
  ...textMarkup,
  content: {
    gridColumn: '1 / 3'
  },
  header: {
    '& h2, & p': {
      lineHeight: '1.25em',
      margin: '0'
    }
  },
  floatRight: {
    float: "right",
    marginLeft: "20px"
  }
};

class About extends React.Component {

  static propTypes = {
    onClose: PropTypes.func.isRequired,
    classes: PropTypes.object.isRequired,
  };

  render() {
    const { classes, onClose } = this.props;

    return (
      <SignUpPay medium onClose={onClose}>
        <div className={`${classes.text} ${classes.content}`}>
          <div className={classes.header}>
            <h2><b>Doodle3D Transform</b> <small>v{VERSION}</small></h2>
          </div>
          <img src={iconDoodle3D} className={classes.floatRight} />
          <p>TODO: описание проекта 3D-модельки</p>
          <p>
            <Link to={'/releasenotes'}>Примечания к версиям</Link> | &nbsp;
            <Link to={'/licenses'}>Лицензии</Link> | &nbsp;
            <Link to={'/help'}>Помощь</Link> | &nbsp;
            <Link to={'/donate'}>Поддержать проект</Link> | &nbsp;
            <a target='_blank' href='https://twitter.com/doodle3d_app'>Twitter</a> | &nbsp; 
            <a target='_blank' href='https://github.com/doodle3d/'>Github</a> 
          </p>
        </div>
      </SignUpPay>
    );
  }
}

export default connect(state => ({ }), dispatch => ({
  onClose: () => dispatch(actions.router.push(`/`)),
}))(injectSheet(styles)(About));
