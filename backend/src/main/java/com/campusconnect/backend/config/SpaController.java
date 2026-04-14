package com.campusconnect.backend.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

/**
 * Forwards all non-API, non-static routes to React's index.html
 * so that React Router (client-side navigation) works correctly.
 */
@Controller
public class SpaController {

    @RequestMapping(value = {
        "/",
        "/login",
        "/register",
        "/admin/login",
        "/dashboard",
        "/browse",
        "/report-lost",
        "/report-found",
        "/my-reports",
        "/claims",
        "/admin"
    })
    public String forward() {
        return "forward:/index.html";
    }
}
