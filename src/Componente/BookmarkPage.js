import React, { useState, useRef } from 'react';
import { Tooltip } from 'react-bootstrap';

import '../index.css'
import { OverlayTrigger } from 'react-bootstrap';
    

const App = () => {
    const tooltip_Remove = (
        <Tooltip id="tooltip">
            Remove
        </Tooltip>
    )

  return (
    <>
    <div className='pagina-profil-full'>
        <div className='header'>
            <h2 className='h2-header'>HEADER</h2>
        </div>
        <div className='pagina-profil'>
            <div className='profil-header'>
                <div className='container-profil-header'>
                    <div className='ph-titlu'>Hello, Drwpa</div>
                    <div className='ph-nav'>
                        <ul className='nav-bar'>
                            <li className='nav-item'>
                                <a className='nav-link' href='\'>
                                <i className='fas fa-user mr-2'>
                                    </i>
                                Profile
                                </a>
                            </li>
                            <li className='nav-item'>
                                <a className='nav-link-active' href='\'>
                                <i className='fas fa-bookmark mr-2'>
                                    </i>
                                Bookmarks
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className='bookmark-content'>
                <div className='bookmark-container'>
                    <div className='bookmark-films-header'>
                        <div className='bookmark-header'>
                            <h2 className='h2-heading'>
                                <i className='fas fa-bookmark mr-3'></i>
                                Bookmarked movies
                            </h2>
                        </div>
                        <div className='films-area'>
                            <div className='film-list'>
                                <div className='flw-item'>
                                    <div className='film-poster'>
                                        <OverlayTrigger placement="top" delay={{ show: 250, hide: 0 }} overlay={tooltip_Remove} >
                                    <div className='remove-film'>
                                        <i className='fas fa-times'></i>
                                    </div>
                                    </OverlayTrigger>
                                        <div className='rating-box'>
                                            <i className='fas fa-star mr-1 star-color'></i>
                                            9.99
                                        </div>
                                        <img className='film-img' src='https://cdn.noitatnemucod.net/thumbnail/300x400/100/b51f863b05f30576cf9d85fa9b911bb5.png'></img>
                                    </div>
                                    <div className='film-details'>
                                        <h3 className='film-name'>
                                            <a href='\' className='dynamic-name'>Jujutsu Kaisen 2nd Season</a>
                                        </h3>
                                    </div>
                                </div>
                                <div className='flw-item'>
                                    <div className='film-poster'>
                                        <OverlayTrigger placement="top" delay={{ show: 250, hide: 0 }} overlay={tooltip_Remove} >
                                    <div className='remove-film'>
                                        <i className='fas fa-times'></i>
                                    </div>
                                    </OverlayTrigger>
                                        <div className='rating-box'>
                                            <i className='fas fa-star mr-1 star-color'></i>
                                            9.99
                                        </div>
                                        <img className='film-img' src='https://cdn.noitatnemucod.net/thumbnail/300x400/100/b51f863b05f30576cf9d85fa9b911bb5.png'></img>
                                    </div>
                                    <div className='film-details'>
                                        <h3 className='film-name'>
                                            <a href='\' className='dynamic-name'>Jujutsu Kaisen 2nd Season</a>
                                        </h3>
                                    </div>
                                </div>
                                <div className='flw-item'>
                                    <div className='film-poster'>
                                        <OverlayTrigger placement="top" delay={{ show: 250, hide: 0 }} overlay={tooltip_Remove} >
                                    <div className='remove-film'>
                                        <i className='fas fa-times'></i>
                                    </div>
                                    </OverlayTrigger>
                                        <div className='rating-box'>
                                            <i className='fas fa-star mr-1 star-color'></i>
                                            9.99
                                        </div>
                                        <img className='film-img' src='https://cdn.noitatnemucod.net/thumbnail/300x400/100/b51f863b05f30576cf9d85fa9b911bb5.png'></img>
                                    </div>
                                    <div className='film-details'>
                                        <h3 className='film-name'>
                                            <a href='\' className='dynamic-name'>Jujutsu Kaisen 2nd Season</a>
                                        </h3>
                                    </div>
                                </div>
                                <div className='flw-item'>
                                    <div className='film-poster'>
                                        <OverlayTrigger placement="top" delay={{ show: 250, hide: 0 }} overlay={tooltip_Remove} >
                                    <div className='remove-film'>
                                        <i className='fas fa-times'></i>
                                    </div>
                                    </OverlayTrigger>
                                        <div className='rating-box'>
                                            <i className='fas fa-star mr-1 star-color'></i>
                                            9.99
                                        </div>
                                        <img className='film-img' src='https://cdn.noitatnemucod.net/thumbnail/300x400/100/b51f863b05f30576cf9d85fa9b911bb5.png'></img>
                                    </div>
                                    <div className='film-details'>
                                        <h3 className='film-name'>
                                            <a href='\' className='dynamic-name'>Jujutsu Kaisen 2nd Season</a>
                                        </h3>
                                    </div>
                                </div>
                                <div className='flw-item'>
                                    <div className='film-poster'>
                                        <OverlayTrigger placement="top" delay={{ show: 250, hide: 0 }} overlay={tooltip_Remove} >
                                    <div className='remove-film'>
                                        <i className='fas fa-times'></i>
                                    </div>
                                    </OverlayTrigger>
                                        <div className='rating-box'>
                                            <i className='fas fa-star mr-1 star-color'></i>
                                            9.99
                                        </div>
                                        <img className='film-img' src='https://cdn.noitatnemucod.net/thumbnail/300x400/100/b51f863b05f30576cf9d85fa9b911bb5.png'></img>
                                    </div>
                                    <div className='film-details'>
                                        <h3 className='film-name'>
                                            <a href='\' className='dynamic-name'>Jujutsu Kaisen 2nd Season</a>
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  );
}

export default App;
