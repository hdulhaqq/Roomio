import React from 'react'
import { Link } from 'react-router-dom'
import roomioIcon from '../assets/roomio-icon.png'
import roomioWordmark from '../assets/roomio-wordmark.png'
import roomioWordmarkTagline from '../assets/roomio-wordmark-tagline.png'

export default function RoomioLogo({ variant = 'horizontal', to = '/' }) {
  if (variant === 'vertical') {
    return (
      <div className="roomio-logo-vertical">
        <img
          src={roomioIcon}
          alt="Roomio Icon"
          className="roomio-icon-lg"
        />
        <img
          src={roomioWordmarkTagline}
          alt="Roomio - Find your space. Book with ease."
          className="roomio-wordmark-tagline-img"
        />
      </div>
    )
  }

  return (
    <Link to={to} className="roomio-logo-horizontal" aria-label="Roomio Home">
      <img
        src={roomioIcon}
        alt="Roomio Icon"
        className="roomio-icon-sm"
      />
      <img
        src={roomioWordmark}
        alt="roomio"
        className="roomio-wordmark-img"
      />
    </Link>
  )
}
