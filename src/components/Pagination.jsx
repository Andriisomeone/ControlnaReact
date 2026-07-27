import React from 'react';

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    return (
        <div className="pagination">
            <button disabled={currentPage <= 1} onClick={() => onPageChange(currentPage - 1)}>
                Назад
            </button>
            <span>Сторінка {currentPage} з {totalPages}</span>
            <button disabled={currentPage >= totalPages} onClick={() => onPageChange(currentPage + 1)}>
                Вперед
            </button>
        </div>
    );
};