import styles from './styles.module.css'
import logo from '../../../images/logo.png'
const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <img src={logo} alt='Логотип'/>

                <nav className={styles.nav}>
                    <a href='/questions'>База вопросов</a>
                    <a href='/collections'>Коллекции</a>
                    <a href='#'>Материалы</a>
                    <a href='#'>Навыки (hh)</a>
                </nav>

                <div className={styles.actions}>
                    <button type='button' className={styles.loginBtn}>
                        Вход
                    </button>

                    <button type='button' className={styles.registerBtn}>
                        Регистрация
                    </button>
                </div>
            </div>
            
        </header>
    )
}

export default Header;