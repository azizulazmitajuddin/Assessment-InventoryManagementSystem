<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Illuminate\Http\Request;

class InventoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $inventories = Inventory::select(['id', 'name', 'quantity'])->get();
        return response()->json($inventories, 200);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $inventory = Inventory::create(['name' => $request->name, 'quantity' => $request->quantity]);
        return response()->json([
                'id' => $inventory->id, 
                'name' => $inventory->name, 
                'quantity' => $inventory->quantity
            ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $inventory = Inventory::find($id);
        return response()->json([
                'id' => $inventory->id, 
                'name' => $inventory->name, 
                'quantity' => $inventory->quantity
            ], 200);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $inventory = Inventory::find($id);
        $inventory->update(['name' => $request->name, 'quantity' => $request->quantity]);
        return response()->json([
                'id' => $inventory->id, 
                'name' => $inventory->name, 
                'quantity' => $inventory->quantity
            ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Inventory::destroy($id);
        return response()->json(['Inventory deleted']);
    }
}
