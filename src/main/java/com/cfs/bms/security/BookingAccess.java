package com.cfs.bms.security;

import com.cfs.bms.repository.BookingRepository;
import com.cfs.bms.repository.CartRepository;
import com.cfs.bms.repository.UserRepository;
import org.springframework.stereotype.Component;

@Component
public class BookingAccess {
    private final UserRepository users;
    private final BookingRepository bookings;
    private final CartRepository carts;

    public BookingAccess(UserRepository users, BookingRepository bookings, CartRepository carts) {
        this.users = users;
        this.bookings = bookings;
        this.carts = carts;
    }

    public boolean user(Long id, String email) {
        return users.existsByIdAndEmail(id, email);
    }

    public boolean booking(Long id, String email) {
        return bookings.existsByIdAndUserEmail(id, email);
    }

    public boolean cart(String id, String email) {
        return carts.existsByCartIdAndUserEmail(id, email);
    }
}
