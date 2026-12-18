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
    // <Link to={'/releasenotes'}>Примечания к версиям</Link> | &nbsp;
    // <a target='_blank' href='https://github.com/doodle3d/'>Github</a> 
    return (
      <SignUpPay medium onClose={onClose}>
        <div className={`${classes.text} ${classes.content}`}>
          <div className={classes.header}>
            <h2><b>3D Модельки</b> <small>v{VERSION}</small></h2>
          </div>
          <img src={iconDoodle3D} className={classes.floatRight} />
          <p> </p>
          <p> </p>
          <p> </p>
          <p> </p>
          <p> </p>
          <p> </p>
          <p> </p>
          <p> </p>
          <p> </p>
          <p> </p>
          <p> </p>
          <p> </p>
          <p>3D-Модельки v2.1 — бесплатный русифицированный 3D-редактор, позволяющий легко и просто создавать 3D-модельки начиная с детского сада.</p>
          <p>Проект создан на основе открытого программного обеспечения в 2026 году для проекта «3D Образование».</p>
          <p>Руководитель проекта — Гурьев Андрей Сергеевич, программист — Шмаков Глеб. Отдельная благодарность за участие в проекте — Барышниковой Алене, Жанполь Никите и Гурьевой Катюшке.</p>
          <p>
            <a target='_blank' href='https://3d-edu.ru/'>3D Образование</a> 
          </p>
        </div>
      </SignUpPay>
    );
  }
}

export default connect(state => ({ }), dispatch => ({
  onClose: () => dispatch(actions.router.push(`/`)),
}))(injectSheet(styles)(About));
