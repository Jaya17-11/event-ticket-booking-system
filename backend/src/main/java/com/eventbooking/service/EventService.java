package com.eventbooking.service;

import com.eventbooking.config.DtoMapper;
import com.eventbooking.dto.EventDTO;
import com.eventbooking.dto.EventResponseDTO;
import com.eventbooking.dto.EventSalesDTO;
import com.eventbooking.dto.IncreaseSeatsDTO;
import com.eventbooking.entity.BookingStatus;
import com.eventbooking.entity.Event;
import com.eventbooking.exception.BadRequestException;
import com.eventbooking.exception.EventNotFoundException;
import com.eventbooking.repository.BookingRepository;
import com.eventbooking.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EventService {

    private final EventRepository eventRepository;
    private final BookingRepository bookingRepository;
    private final DtoMapper dtoMapper;

    public List<EventResponseDTO> getAllEvents() {
        return eventRepository.findAll().stream()
                .map(dtoMapper::toEventResponse)
                .collect(Collectors.toList());
    }

    public EventResponseDTO getEventById(Long id) {
        Event event = findEventById(id);
        return dtoMapper.toEventResponse(event);
    }

    @Transactional
    public EventResponseDTO createEvent(EventDTO eventDTO) {
        Event event = Event.builder()
                .eventName(eventDTO.getEventName())
                .category(eventDTO.getCategory())
                .location(eventDTO.getLocation())
                .eventDate(eventDTO.getEventDate())
                .totalSeats(eventDTO.getTotalSeats())
                .availableSeats(eventDTO.getTotalSeats())
                .ticketPrice(eventDTO.getTicketPrice())
                .build();

        Event saved = eventRepository.save(event);
        return dtoMapper.toEventResponse(saved);
    }

    @Transactional
    public EventResponseDTO updateEvent(Long id, EventDTO eventDTO) {
        Event event = findEventById(id);

        int seatsBooked = event.getTotalSeats() - event.getAvailableSeats();

        event.setEventName(eventDTO.getEventName());
        event.setCategory(eventDTO.getCategory());
        event.setLocation(eventDTO.getLocation());
        event.setEventDate(eventDTO.getEventDate());
        event.setTicketPrice(eventDTO.getTicketPrice());

        if (eventDTO.getTotalSeats() < seatsBooked) {
            throw new BadRequestException("Total seats cannot be less than already booked seats (" + seatsBooked + ")");
        }

        event.setTotalSeats(eventDTO.getTotalSeats());
        event.setAvailableSeats(eventDTO.getTotalSeats() - seatsBooked);

        Event updated = eventRepository.save(event);
        return dtoMapper.toEventResponse(updated);
    }

    @Transactional
    public void deleteEvent(Long id) {
        Event event = findEventById(id);
        eventRepository.delete(event);
    }

    @Transactional
    public EventResponseDTO increaseSeats(Long id, IncreaseSeatsDTO dto) {
        Event event = findEventById(id);
        event.setTotalSeats(event.getTotalSeats() + dto.getAdditionalSeats());
        event.setAvailableSeats(event.getAvailableSeats() + dto.getAdditionalSeats());
        Event updated = eventRepository.save(event);
        return dtoMapper.toEventResponse(updated);
    }

    public List<EventSalesDTO> getEventSales() {
        return eventRepository.findAll().stream()
                .map(event -> {
                    Long ticketsSold = bookingRepository.getTicketsSold(event.getId(), BookingStatus.BOOKED);
                    BigDecimal revenue = event.getTicketPrice().multiply(BigDecimal.valueOf(ticketsSold));
                    return EventSalesDTO.builder()
                            .eventId(event.getId())
                            .eventName(event.getEventName())
                            .ticketsSold(ticketsSold)
                            .revenue(revenue)
                            .build();
                })
                .collect(Collectors.toList());
    }

    public Event findEventById(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new EventNotFoundException("Event not found with id: " + id));
    }
}
