import React from 'react'

export default function Container({ children }) {
    return (
        <div className="p-0">
            <div className="mt-0">
                {children}
            </div>
        </div>
    )
}